makeLesson("S030", {
  "scripts": [
    [
      2,
      [
        "flag"
      ],
      [
        "set",
        "Bến cuối",
        1
      ],
      [
        "set",
        "Đã tới",
        0
      ],
      [
        "set",
        "Bận",
        0
      ],
      [
        "wear",
        "Một"
      ],
      [
        "wipe",
        "Dãy"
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
            "Bến cuối",
            [
              "+",
              1,
              [
                "mod",
                [
                  "var",
                  "Bến cuối"
                ],
                3
              ]
            ]
          ],
          [
            "nextCostume"
          ]
        ]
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
            "Bận",
            1
          ],
          [
            "send",
            "Đi"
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
      0,
      [
        "receive",
        "Đi"
      ],
      [
        "go",
        -165,
        -45
      ],
      [
        "set",
        "Đã tới",
        0
      ],
      [
        "wipe",
        "Dãy"
      ],
      [
        "repeat",
        [
          "var",
          "Bến cuối"
        ],
        [
          [
            "add",
            "Đã tới",
            1
          ],
          [
            "glide",
            0.45,
            [
              "+",
              -165,
              [
                "×",
                100,
                [
                  "var",
                  "Đã tới"
                ]
              ]
            ],
            -45
          ],
          [
            "push",
            [
              "var",
              "Đã tới"
            ],
            "Dãy"
          ]
        ]
      ],
      [
        "say",
        [
          "join",
          "Dừng bến ",
          [
            "var",
            "Đã tới"
          ]
        ]
      ]
    ]
  ],
  "vars": [
    "Bến cuối",
    "Đã tới",
    "Bận"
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
        3,
        5
      ],
      "kind": "variable",
      "wrong": [
        "repeat",
        3,
        [
          [
            "add",
            "Đã tới",
            1
          ],
          [
            "glide",
            0.45,
            [
              "+",
              -165,
              [
                "×",
                100,
                [
                  "var",
                  "Đã tới"
                ]
              ]
            ],
            -45
          ],
          [
            "push",
            [
              "var",
              "Đã tới"
            ],
            "Dãy"
          ]
        ]
      ]
    }
  ],
  "count": 1,
  "tests": {
    "Bến cuối": 2,
    "Đã tới": 2,
    "x": 35,
    "list": "1,2",
    "thirdWear": 2
  },
  "hint": "Bến xa:Thử khoảng cách 80 bước giữa các bến.",
  "positions": [
    [
      -165,
      -45
    ],
    [
      -170,
      -135
    ],
    [
      110,
      -115
    ]
  ],
  "upright": true,
  "sizes": [
    23,
    26,
    100
  ],
  "round": {
    "mode": "gesture",
    "target": 0,
    "taps": 1,
    "guide": "Bấm biển chọn bến cuối 1, 2 hoặc 3. Rô-bốt xuất phát xe từ x=-165; các bến cách nhau 100 bước. Xe chỉ tới bến đã chọn; nhật ký ghi số bến đã ghé. Chờ hết lượt rồi chọn lại.",
    "call": "Nhật ký hiện các bến đã qua",
    "alt": 4,
    "gestures": [
      {
        "kind": "timeline",
        "steps": [
          {
            "actor": 2
          },
          {
            "actor": 1
          },
          {
            "delay": 2
          }
        ],
        "expect": {
          "Bến cuối": 2,
          "Đã tới": 2,
          "x": 35,
          "list": "1,2",
          "thirdWear": 2
        }
      },
      {
        "kind": "timeline",
        "steps": [
          {
            "actor": 1
          },
          {
            "delay": 1.1
          }
        ],
        "expect": {
          "Bến cuối": 1,
          "Đã tới": 1,
          "x": -65,
          "list": "1"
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
          },
          {
            "actor": 1
          },
          {
            "delay": 2.6
          }
        ],
        "expect": {
          "Bến cuối": 3,
          "Đã tới": 3,
          "x": 135,
          "list": "1,2,3"
        }
      },
      {
        "kind": "timeline",
        "steps": [
          {
            "actor": 2
          },
          {
            "actor": 1
          },
          {
            "delay": 2
          },
          {
            "actor": 2
          },
          {
            "actor": 1
          },
          {
            "delay": 2.5
          }
        ],
        "expect": {
          "Bến cuối": 3,
          "Đã tới": 3,
          "list": "1,2,3"
        }
      }
    ]
  },
  "visibleLists": {
    "Dãy": [
      325,
      6,
      146,
      100
    ]
  }
});
