makeLesson("S325", {
  "scripts": [
    [
      2,
      [
        "flag"
      ],
      [
        "set",
        "Mở",
        0
      ],
      [
        "set",
        "Qua",
        0
      ],
      [
        "wear",
        "Một"
      ]
    ],
    [
      0,
      [
        "flag"
      ],
      [
        "go",
        -140,
        0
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
            "Mở"
          ],
          0
        ],
        [
          [
            "set",
            "Mở",
            1
          ],
          [
            "together",
            "Cổng"
          ]
        ]
      ]
    ],
    [
      2,
      [
        "receive",
        "Cổng"
      ],
      [
        "wear",
        "Hai"
      ],
      [
        "wait",
        3
      ],
      [
        "set",
        "Mở",
        0
      ],
      [
        "wear",
        "Một"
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
            "Mở"
          ],
          1
        ],
        [
          [
            "glide",
            1.2,
            140,
            0
          ],
          [
            "either",
            [
              "=",
              [
                "var",
                "Mở"
              ],
              1
            ],
            [
              [
                "set",
                "Qua",
                1
              ],
              [
                "say",
                "Qua trọn"
              ]
            ],
            [
              [
                "go",
                -140,
                0
              ]
            ]
          ]
        ]
      ]
    ]
  ],
  "vars": [
    "Mở",
    "Qua"
  ],
  "lists": {},
  "hiddenVars": [],
  "bugs": [
    {
      "path": [
        4,
        2,
        1
      ],
      "kind": "condition",
      "wrong": [
        "=",
        [
          "var",
          "Mở"
        ],
        0
      ]
    }
  ],
  "count": 1,
  "tests": {
    "Qua": 1,
    "x": 140,
    "say": "Qua trọn"
  },
  "hint": "Canh khó:Giảm thời gian mở còn 2 giây.",
  "positions": [
    [
      -140,
      0
    ],
    [
      155,
      -120
    ],
    [
      0,
      65
    ],
    [
      0,
      -65
    ]
  ],
  "upright": true,
  "sizes": [
    28,
    26,
    65,
    65
  ],
  "round": {
    "mode": "gesture",
    "target": 0,
    "taps": 1,
    "guide": "Bấm Phao trên mở cổng trong 3 giây, phao trên đổi dáng; bấm lại lúc mở không kéo dài giờ. Bấm thuyền khi cổng mở: thuyền lướt qua giữa hai phao, cần 1,2 giây. Nếu cổng đã khép lúc thuyền qua hết thì không tính Qua. Cờ xanh đưa thuyền về bờ.",
    "call": "Cờ báo qua trọn hay mắc đuôi",
    "alt": 4,
    "gestures": [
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
            "delay": 1.4
          }
        ],
        "expect": {
          "Qua": 1,
          "x": 140,
          "say": "Qua trọn"
        }
      },
      {
        "kind": "timeline",
        "steps": [
          {
            "actor": 0
          },
          {
            "delay": 0.4
          }
        ],
        "expect": {
          "Qua": 0,
          "x": -140,
          "Mở": 0
        }
      },
      {
        "kind": "timeline",
        "steps": [
          {
            "actor": 2
          },
          {
            "delay": 3.4
          },
          {
            "actor": 0
          }
        ],
        "expect": {
          "Qua": 0,
          "x": -140,
          "Mở": 0,
          "thirdWear": 1,
          "fourthWear": 1
        }
      },
      {
        "kind": "timeline",
        "steps": [
          {
            "actor": 2
          },
          {
            "delay": 2
          },
          {
            "actor": 0
          },
          {
            "delay": 1.5
          }
        ],
        "expect": {
          "Qua": 0,
          "x": -140,
          "Mở": 0
        }
      }
    ]
  }
});
