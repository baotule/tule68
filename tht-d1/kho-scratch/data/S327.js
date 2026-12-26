makeLesson("S327", {
  "scripts": [
    [
      0,
      [
        "flag"
      ],
      [
        "set",
        "Bên",
        1
      ],
      [
        "set",
        "Mốc",
        0
      ],
      [
        "go",
        -130,
        5
      ]
    ],
    [
      0,
      [
        "click"
      ],
      [
        "set",
        "Bên",
        [
          "-",
          3,
          [
            "var",
            "Bên"
          ]
        ]
      ],
      [
        "dx",
        [
          "item",
          [
            "var",
            "Bên"
          ],
          "Lệch"
        ]
      ]
    ],
    [
      2,
      [
        "flag"
      ],
      [
        "go",
        -100,
        -40
      ],
      [
        "wear",
        "Một"
      ]
    ],
    [
      2,
      [
        "click"
      ],
      [
        "if",
        [
          "<",
          [
            "var",
            "Mốc"
          ],
          4
        ],
        [
          [
            "either",
            [
              "=",
              [
                "var",
                "Bên"
              ],
              [
                "costume",
                "number"
              ]
            ],
            [
              [
                "dx",
                50
              ],
              [
                "add",
                "Mốc",
                1
              ],
              [
                "nextCostume"
              ],
              [
                "send",
                "Trượt"
              ]
            ],
            [
              [
                "send",
                "Rơi"
              ]
            ]
          ]
        ]
      ]
    ],
    [
      0,
      [
        "receive",
        "Trượt"
      ],
      [
        "dx",
        50
      ]
    ],
    [
      0,
      [
        "receive",
        "Rơi"
      ],
      [
        "sety",
        -90
      ],
      [
        "set",
        "Mốc",
        5
      ]
    ]
  ],
  "vars": [
    "Bên",
    "Mốc"
  ],
  "lists": {
    "Lệch": [
      -60,
      60
    ]
  },
  "hiddenVars": [],
  "bugs": [
    {
      "path": [
        3,
        2,
        2,
        0,
        1
      ],
      "kind": "condition",
      "wrong": [
        "not",
        [
          "=",
          [
            "var",
            "Bên"
          ],
          [
            "costume",
            "number"
          ]
        ]
      ]
    }
  ],
  "count": 1,
  "tests": {
    "Bên": 1,
    "thirdWear": 2,
    "Mốc": 1,
    "x": -80,
    "thirdX": -50
  },
  "hint": "Nghiêng mạnh:Thử góc 25 độ.",
  "positions": [
    [
      -130,
      5
    ],
    [
      150,
      -125
    ],
    [
      -100,
      -40
    ]
  ],
  "upright": true,
  "sizes": [
    26,
    26,
    100
  ],
  "layers": [
    4,
    3,
    1
  ],
  "round": {
    "mode": "gesture",
    "target": 0,
    "taps": 1,
    "guide": "Ếch bấm để đổi bên đứng (1 trái, 2 phải). Lá mỗi lần bấm trượt 50 bước nếu Ếch đứng bên ngược chiều nghiêng; lá đổi nghiêng sau mỗi nhịp. Đứng cùng chiều thì Ếch rơi, Mốc 5; Mốc 4 là tới bờ. Cờ xanh đặt lại; Cá chờ ở bờ.",
    "call": "Ếch trụ đến khi lá chạm bờ",
    "alt": 4,
    "gestures": [
      {
        "kind": "timeline",
        "steps": [
          {
            "actor": 2
          }
        ],
        "expect": {
          "Bên": 1,
          "thirdWear": 2,
          "Mốc": 1,
          "x": -80,
          "thirdX": -50
        }
      },
      {
        "kind": "timeline",
        "steps": [
          {
            "actor": 0
          },
          {
            "actor": 2
          }
        ],
        "expect": {
          "Bên": 2,
          "Mốc": 5,
          "y": -90,
          "thirdX": -100
        }
      },
      {
        "kind": "timeline",
        "steps": [
          {
            "actor": 2
          },
          {
            "actor": 0
          },
          {
            "actor": 2
          },
          {
            "actor": 0
          },
          {
            "actor": 2
          },
          {
            "actor": 0
          },
          {
            "actor": 2
          }
        ],
        "expect": {
          "Mốc": 4,
          "x": 130,
          "thirdX": 100,
          "y": 5
        }
      },
      {
        "kind": "timeline",
        "steps": [
          {
            "actor": 2
          },
          {
            "actor": 2
          }
        ],
        "expect": {
          "Mốc": 5,
          "y": -90,
          "thirdX": -50
        }
      }
    ]
  }
});
