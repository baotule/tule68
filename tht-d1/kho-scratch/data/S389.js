makeLesson("S389", {
  "scripts": [
    [
      0,
      [
        "flag"
      ],
      [
        "set",
        "Ngày",
        0
      ],
      [
        "set",
        "Kho",
        6
      ],
      [
        "set",
        "Nước A",
        0
      ],
      [
        "set",
        "Nước B",
        0
      ],
      [
        "set",
        "Sống A",
        1
      ],
      [
        "set",
        "Sống B",
        1
      ],
      [
        "set",
        "Còn sống",
        2
      ],
      [
        "wear",
        "Hai"
      ]
    ],
    [
      3,
      [
        "flag"
      ],
      [
        "wear",
        "Hai"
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
          ">",
          [
            "var",
            "Kho"
          ],
          0
        ],
        [
          [
            "if",
            [
              "=",
              [
                "var",
                "Sống A"
              ],
              1
            ],
            [
              [
                "if",
                [
                  "<",
                  [
                    "var",
                    "Ngày"
                  ],
                  3
                ],
                [
                  [
                    "add",
                    "Kho",
                    -1
                  ],
                  [
                    "add",
                    "Nước A",
                    1
                  ]
                ]
              ]
            ]
          ]
        ]
      ]
    ],
    [
      3,
      [
        "click"
      ],
      [
        "if",
        [
          ">",
          [
            "var",
            "Kho"
          ],
          0
        ],
        [
          [
            "if",
            [
              "=",
              [
                "var",
                "Sống B"
              ],
              1
            ],
            [
              [
                "if",
                [
                  "<",
                  [
                    "var",
                    "Ngày"
                  ],
                  3
                ],
                [
                  [
                    "add",
                    "Kho",
                    -1
                  ],
                  [
                    "add",
                    "Nước B",
                    1
                  ]
                ]
              ]
            ]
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
          "<",
          [
            "var",
            "Ngày"
          ],
          3
        ],
        [
          [
            "add",
            "Ngày",
            1
          ],
          [
            "send",
            "Tiêu"
          ],
          [
            "set",
            "Còn sống",
            [
              "+",
              [
                "var",
                "Sống A"
              ],
              [
                "var",
                "Sống B"
              ]
            ]
          ],
          [
            "say",
            [
              "join",
              "Còn sống ",
              [
                "var",
                "Còn sống"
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
        "Tiêu"
      ],
      [
        "if",
        [
          "=",
          [
            "var",
            "Sống A"
          ],
          1
        ],
        [
          [
            "either",
            [
              ">",
              [
                "var",
                "Nước A"
              ],
              0
            ],
            [
              [
                "add",
                "Nước A",
                -1
              ]
            ],
            [
              [
                "set",
                "Sống A",
                0
              ],
              [
                "wear",
                "Một"
              ]
            ]
          ]
        ]
      ]
    ],
    [
      3,
      [
        "receive",
        "Tiêu"
      ],
      [
        "if",
        [
          "=",
          [
            "var",
            "Sống B"
          ],
          1
        ],
        [
          [
            "either",
            [
              ">",
              [
                "var",
                "Nước B"
              ],
              0
            ],
            [
              [
                "add",
                "Nước B",
                -1
              ]
            ],
            [
              [
                "set",
                "Sống B",
                0
              ],
              [
                "wear",
                "Một"
              ]
            ]
          ]
        ]
      ]
    ]
  ],
  "vars": [
    "Ngày",
    "Kho",
    "Nước A",
    "Nước B",
    "Sống A",
    "Sống B",
    "Còn sống"
  ],
  "lists": {},
  "hiddenVars": [
    "Sống A",
    "Sống B"
  ],
  "bugs": [
    {
      "path": [
        2,
        2,
        2,
        0,
        2,
        0,
        1
      ],
      "kind": "condition",
      "wrong": [
        "<",
        [
          "var",
          "Ngày"
        ],
        0
      ]
    }
  ],
  "count": 1,
  "tests": {
    "Ngày": 3,
    "Kho": 3,
    "Nước A": 0,
    "Sống A": 1,
    "Sống B": 0,
    "Còn sống": 1,
    "wear": 2,
    "fourthWear": 1
  },
  "hint": "Mùa dài hơn:Bốn ngày, dự trữ 8 giọt.",
  "positions": [
    [
      -60,
      -75
    ],
    [
      145,
      75
    ],
    [
      0,
      75
    ],
    [
      95,
      -60
    ]
  ],
  "upright": true,
  "sizes": [
    34,
    25,
    70,
    65
  ],
  "round": {
    "mode": "gesture",
    "target": 0,
    "taps": 1,
    "guide": "Có 6 giọt dự trữ và 2 cây. Trước khi sang ngày mới, bấm Mầm hoặc Hoa để chia 1 giọt vào cây còn sống. Bấm Mặt Trời sang ngày, mỗi cây cần 1 giọt; thiếu thì héo và không hồi sinh. Sau 3 ngày, đếm cây sống; không cho dùng giọt thứ 7.",
    "call": "Đếm số cây sống hết mùa khô",
    "alt": 4,
    "gestures": [
      {
        "kind": "timeline",
        "steps": [
          {
            "actor": 0
          },
          {
            "actor": 0
          },
          {
            "actor": 0
          },
          {
            "actor": 1
          },
          {
            "actor": 1
          },
          {
            "actor": 1
          }
        ],
        "expect": {
          "Ngày": 3,
          "Kho": 3,
          "Nước A": 0,
          "Sống A": 1,
          "Sống B": 0,
          "Còn sống": 1,
          "wear": 2,
          "fourthWear": 1
        }
      },
      {
        "kind": "timeline",
        "steps": [
          {
            "actor": 0
          },
          {
            "actor": 3
          },
          {
            "actor": 1
          },
          {
            "actor": 0
          },
          {
            "actor": 3
          },
          {
            "actor": 1
          },
          {
            "actor": 0
          },
          {
            "actor": 3
          },
          {
            "actor": 1
          }
        ],
        "expect": {
          "Ngày": 3,
          "Kho": 0,
          "Còn sống": 2,
          "Nước A": 0,
          "Nước B": 0,
          "wear": 2,
          "fourthWear": 2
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
            "actor": 3
          },
          {
            "actor": 1
          },
          {
            "actor": 1
          }
        ],
        "expect": {
          "Ngày": 3,
          "Kho": 6,
          "Còn sống": 0,
          "wear": 1,
          "fourthWear": 1
        }
      }
    ]
  },
  "printCompact": true,
  "varPositions": {
    "Ngày": [
      6,
      6
    ],
    "Kho": [
      115,
      6
    ],
    "Nước A": [
      225,
      6
    ],
    "Nước B": [
      6,
      34
    ],
    "Còn sống": [
      135,
      34
    ]
  }
});
