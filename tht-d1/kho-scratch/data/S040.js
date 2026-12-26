makeLesson("S040", {
  "scripts": [
    [
      0,
      [
        "flag"
      ],
      [
        "set",
        "Nhịp",
        1
      ],
      [
        "set",
        "Độ trễ",
        0.3
      ],
      [
        "set",
        "Bận",
        0
      ],
      [
        "set",
        "Đã qua",
        0
      ],
      [
        "wipe",
        "Dãy"
      ]
    ],
    [
      1,
      [
        "click"
      ],
      [
        "if",
        [
          "=",
          [
            "var",
            "Bận"
          ],
          0
        ],
        [
          [
            "set",
            "Nhịp",
            [
              "-",
              3,
              [
                "var",
                "Nhịp"
              ]
            ]
          ],
          [
            "set",
            "Độ trễ",
            [
              "×",
              [
                "var",
                "Nhịp"
              ],
              0.3
            ]
          ],
          [
            "say",
            [
              "join",
              "Nhịp ",
              [
                "var",
                "Độ trễ"
              ]
            ]
          ]
        ]
      ]
    ],
    [
      0,
      [
        "click"
      ],
      [
        "if",
        [
          "=",
          [
            "var",
            "Bận"
          ],
          0
        ],
        [
          [
            "set",
            "Bận",
            1
          ],
          [
            "set",
            "Đã qua",
            0
          ],
          [
            "wipe",
            "Dãy"
          ],
          [
            "send",
            "Sóng"
          ],
          [
            "set",
            "Bận",
            0
          ]
        ]
      ]
    ],
    [
      2,
      [
        "receive",
        "Sóng"
      ],
      [
        "sety",
        25
      ],
      [
        "push",
        "A",
        "Dãy"
      ],
      [
        "add",
        "Đã qua",
        1
      ],
      [
        "wait",
        [
          "var",
          "Độ trễ"
        ]
      ],
      [
        "sety",
        -25
      ]
    ],
    [
      3,
      [
        "receive",
        "Sóng"
      ],
      [
        "wait",
        [
          "var",
          "Độ trễ"
        ]
      ],
      [
        "sety",
        25
      ],
      [
        "push",
        "B",
        "Dãy"
      ],
      [
        "add",
        "Đã qua",
        1
      ],
      [
        "wait",
        [
          "var",
          "Độ trễ"
        ]
      ],
      [
        "sety",
        -25
      ]
    ],
    [
      4,
      [
        "receive",
        "Sóng"
      ],
      [
        "wait",
        [
          "×",
          2,
          [
            "var",
            "Độ trễ"
          ]
        ]
      ],
      [
        "sety",
        25
      ],
      [
        "push",
        "C",
        "Dãy"
      ],
      [
        "add",
        "Đã qua",
        1
      ],
      [
        "wait",
        [
          "var",
          "Độ trễ"
        ]
      ],
      [
        "sety",
        -25
      ]
    ],
    [
      2,
      [
        "flag"
      ],
      [
        "sety",
        -25
      ]
    ],
    [
      3,
      [
        "flag"
      ],
      [
        "sety",
        -25
      ]
    ],
    [
      4,
      [
        "flag"
      ],
      [
        "sety",
        -25
      ]
    ]
  ],
  "vars": [
    "Nhịp",
    "Độ trễ",
    "Bận",
    "Đã qua"
  ],
  "lists": {
    "Dãy": []
  },
  "hiddenVars": [
    "Bận"
  ],
  "bugs": [
    {
      "path": [
        5,
        2
      ],
      "kind": "variable",
      "wrong": [
        "wait",
        0
      ]
    }
  ],
  "count": 1,
  "tests": {
    "Nhịp": 2,
    "Đã qua": 3,
    "list": "A,B,C",
    "thirdY": -25,
    "fourthY": -25,
    "fifthY": -25,
    "Bận": 0
  },
  "hint": "Lá thứ tư:Thêm lá D trễ 3 nhịp.",
  "positions": [
    [
      -170,
      -130
    ],
    [
      170,
      -130
    ],
    [
      -130,
      -25
    ],
    [
      0,
      -25
    ],
    [
      130,
      -25
    ]
  ],
  "upright": true,
  "sizes": [
    25,
    25,
    86,
    86,
    86
  ],
  "round": {
    "mode": "gesture",
    "target": 0,
    "taps": 1,
    "guide": "Bấm Cá đổi nhịp 0,3 hoặc 0,6 giây. Ếch khởi sóng; Lá A nhô cao, sau một nhịp Lá B nhô, rồi Lá C. Mỗi lá trở về mặt ao sau một nhịp. Đợi đủ 3 lá, danh sách ghi thứ tự sóng đến.",
    "call": "Sóng tới lá cuối rồi mặt ao phẳng",
    "alt": 4,
    "gestures": [
      {
        "kind": "timeline",
        "steps": [
          {
            "actor": 1
          },
          {
            "actor": 0
          },
          {
            "delay": 2.7
          }
        ],
        "expect": {
          "Nhịp": 2,
          "Đã qua": 3,
          "list": "A,B,C",
          "thirdY": -25,
          "fourthY": -25,
          "fifthY": -25,
          "Bận": 0
        }
      },
      {
        "kind": "timeline",
        "steps": [
          {
            "actor": 0
          },
          {
            "delay": 2
          }
        ],
        "expect": {
          "Nhịp": 1,
          "Đã qua": 3,
          "list": "A,B,C",
          "thirdY": -25,
          "fourthY": -25,
          "fifthY": -25,
          "Bận": 0
        }
      },
      {
        "kind": "timeline",
        "steps": [
          {
            "actor": 1
          },
          {
            "actor": 0
          },
          {
            "delay": 2.5
          },
          {
            "actor": 0
          },
          {
            "delay": 2.5
          }
        ],
        "expect": {
          "Nhịp": 2,
          "Đã qua": 3,
          "list": "A,B,C",
          "Bận": 0
        }
      }
    ]
  },
  "visibleLists": {
    "Dãy": [
      330,
      6,
      145,
      99
    ]
  }
});
