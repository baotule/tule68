makeLesson("S372", {
  "scripts": [
    [
      0,
      [
        "flag"
      ],
      [
        "set",
        "A",
        -100
      ],
      [
        "set",
        "B",
        -100
      ],
      [
        "set",
        "Lệch",
        0
      ],
      [
        "reset"
      ]
    ],
    [
      0,
      [
        "click"
      ],
      [
        "set",
        "A",
        [
          "timer"
        ]
      ],
      [
        "send",
        "So"
      ]
    ],
    [
      1,
      [
        "click"
      ],
      [
        "set",
        "B",
        [
          "timer"
        ]
      ],
      [
        "send",
        "So"
      ]
    ],
    [
      2,
      [
        "receive",
        "So"
      ],
      [
        "either",
        [
          "hoặc",
          [
            "<",
            [
              "var",
              "A"
            ],
            0
          ],
          [
            "<",
            [
              "var",
              "B"
            ],
            0
          ]
        ],
        [
          [
            "say",
            "Chờ bông kia"
          ]
        ],
        [
          [
            "set",
            "Lệch",
            [
              "math",
              "abs",
              [
                "-",
                [
                  "var",
                  "A"
                ],
                [
                  "var",
                  "B"
                ]
              ]
            ]
          ],
          [
            "either",
            [
              "<",
              [
                "var",
                "Lệch"
              ],
              2
            ],
            [
              [
                "wear",
                "Hai"
              ],
              [
                "say",
                "Hạt"
              ]
            ],
            [
              [
                "wear",
                "Một"
              ],
              [
                "say",
                "Lệch"
              ]
            ]
          ]
        ]
      ]
    ]
  ],
  "vars": [
    "A",
    "B",
    "Lệch"
  ],
  "lists": {},
  "hiddenVars": [],
  "bugs": [
    {
      "path": [
        3,
        2,
        3,
        1,
        1
      ],
      "kind": "condition",
      "wrong": [
        "<",
        [
          "var",
          "Lệch"
        ],
        0
      ]
    }
  ],
  "count": 1,
  "tests": {
    "thirdWear": 2,
    "say": "Hạt"
  },
  "hint": "Ngưỡng bằng 0:Thay 2 bằng 0.",
  "positions": [
    [
      -115,
      -45
    ],
    [
      115,
      -45
    ],
    [
      0,
      30
    ]
  ],
  "upright": true,
  "sizes": [
    36,
    36,
    48
  ],
  "layers": [
    3,
    2,
    1
  ],
  "round": {
    "mode": "gesture",
    "target": 0,
    "taps": 1,
    "guide": "Bấm Ong và Bướm (hai bông) theo thứ tự bất kỳ. Đồng hồ ghi thời gian thật; hai lần chạm cách nhau dưới 2 giây thì Hoa đổi dáng và báo Hạt. Nếu nghỉ 2 giây trở lên thì báo Lệch.",
    "call": "Hạt mọc ở vườn kế bên",
    "alt": 4,
    "gestures": [
      {
        "kind": "timeline",
        "steps": [
          {
            "actor": 0
          },
          {
            "delay": 0.35
          },
          {
            "actor": 1
          }
        ],
        "expect": {
          "thirdWear": 2,
          "say": "Hạt"
        }
      },
      {
        "kind": "timeline",
        "steps": [
          {
            "actor": 0
          },
          {
            "delay": 2.6
          },
          {
            "actor": 1
          }
        ],
        "expect": {
          "thirdWear": 1,
          "say": "Lệch"
        }
      },
      {
        "kind": "timeline",
        "steps": [
          {
            "actor": 1
          },
          {
            "delay": 0.35
          },
          {
            "actor": 0
          }
        ],
        "expect": {
          "thirdWear": 2,
          "say": "Hạt"
        }
      },
      {
        "kind": "timeline",
        "steps": [
          {
            "actor": 0
          }
        ],
        "expect": {
          "Lệch": 0,
          "say": "Chờ bông kia"
        }
      }
    ]
  }
});
