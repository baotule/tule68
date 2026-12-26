makeLesson("S047", {
  "scripts": [
    [
      1,
      [
        "flag"
      ],
      [
        "set",
        "A",
        2
      ],
      [
        "set",
        "B",
        3
      ],
      [
        "set",
        "C",
        4
      ],
      [
        "set",
        "Nút",
        1
      ],
      [
        "set",
        "Kết quả",
        "Chờ"
      ],
      [
        "set",
        "Bận",
        0
      ],
      [
        "wipe",
        "Dãy"
      ]
    ],
    [
      2,
      [
        "flag"
      ],
      [
        "wear",
        "Một"
      ]
    ],
    [
      3,
      [
        "flag"
      ],
      [
        "wear",
        "Một"
      ]
    ],
    [
      4,
      [
        "flag"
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
            "A",
            [
              "-",
              5,
              [
                "var",
                "A"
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
      3,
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
            "B",
            [
              "-",
              4,
              [
                "var",
                "B"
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
      4,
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
            "C",
            [
              "-",
              6,
              [
                "var",
                "C"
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
            "set",
            "Nút",
            1
          ],
          [
            "set",
            "Kết quả",
            "Đi"
          ],
          [
            "wipe",
            "Dãy"
          ],
          [
            "send",
            "Theo luồng"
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
        "flag"
      ],
      [
        "go",
        -185,
        -75
      ]
    ],
    [
      0,
      [
        "receive",
        "Theo luồng"
      ],
      [
        "go",
        -185,
        -75
      ],
      [
        "until",
        [
          "hoặc",
          [
            "=",
            [
              "var",
              "Nút"
            ],
            4
          ],
          [
            "contains",
            [
              "var",
              "Nút"
            ],
            "Dãy"
          ]
        ],
        [
          [
            "glide",
            0.45,
            [
              "item",
              [
                "var",
                "Nút"
              ],
              "X"
            ],
            [
              "item",
              [
                "var",
                "Nút"
              ],
              "Y"
            ]
          ],
          [
            "push",
            [
              "var",
              "Nút"
            ],
            "Dãy"
          ],
          [
            "either",
            [
              "=",
              [
                "var",
                "Nút"
              ],
              1
            ],
            [
              [
                "set",
                "Nút",
                [
                  "var",
                  "A"
                ]
              ]
            ],
            [
              [
                "either",
                [
                  "=",
                  [
                    "var",
                    "Nút"
                  ],
                  2
                ],
                [
                  [
                    "set",
                    "Nút",
                    [
                      "var",
                      "B"
                    ]
                  ]
                ],
                [
                  [
                    "set",
                    "Nút",
                    [
                      "var",
                      "C"
                    ]
                  ]
                ]
              ]
            ]
          ]
        ]
      ],
      [
        "either",
        [
          "=",
          [
            "var",
            "Nút"
          ],
          4
        ],
        [
          [
            "glide",
            0.45,
            190,
            -60
          ],
          [
            "set",
            "Kết quả",
            "Thoát"
          ]
        ],
        [
          [
            "glide",
            0.45,
            [
              "item",
              [
                "var",
                "Nút"
              ],
              "X"
            ],
            [
              "item",
              [
                "var",
                "Nút"
              ],
              "Y"
            ]
          ],
          [
            "set",
            "Kết quả",
            "Lặp"
          ],
          [
            "effect",
            "color",
            35
          ]
        ]
      ],
      [
        "say",
        [
          "var",
          "Kết quả"
        ]
      ],
      [
        "effect",
        "color",
        0
      ]
    ]
  ],
  "vars": [
    "A",
    "B",
    "C",
    "Nút",
    "Kết quả",
    "Bận"
  ],
  "lists": {
    "Dãy": [],
    "X": [
      -105,
      30,
      155
    ],
    "Y": [
      -25,
      -25,
      -25
    ]
  },
  "hiddenVars": [
    "A",
    "B",
    "C",
    "Nút",
    "Bận"
  ],
  "bugs": [
    {
      "path": [
        9,
        3,
        2,
        2,
        2,
        0
      ],
      "kind": "variable",
      "wrong": [
        "set",
        "Nút",
        3
      ]
    }
  ],
  "count": 1,
  "tests": {
    "Kết quả": "Thoát",
    "A": 2,
    "B": 3,
    "C": 4,
    "list": "1,2,3",
    "x": 190,
    "y": -60
  },
  "hint": "Phao thứ tư:Thêm phao D và cập nhật tọa độ cùng điểm thoát.",
  "positions": [
    [
      -185,
      -75
    ],
    [
      170,
      -130
    ],
    [
      -105,
      35
    ],
    [
      30,
      35
    ],
    [
      155,
      35
    ]
  ],
  "upright": true,
  "sizes": [
    24,
    26,
    100,
    100,
    100
  ],
  "round": {
    "mode": "gesture",
    "target": 0,
    "taps": 1,
    "guide": "Ba phao A B C có hai mũi tên. Chạm từng phao để đổi đường: A→B/C, B→C/A, C→Ra/B. Bấm Cá xuất phát thuyền tại A rồi theo lựa chọn tại từng phao. Gặp phao đã ghé thì dừng, đánh dấu vòng lặp; tới Ra thì thoát. Chỉ đổi mũi tên khi dừng.",
    "call": "Báo thoát biển hoặc khoanh vòng lặp",
    "alt": 4,
    "gestures": [
      {
        "kind": "timeline",
        "steps": [
          {
            "actor": 1
          },
          {
            "delay": 3.3
          }
        ],
        "expect": {
          "Kết quả": "Thoát",
          "A": 2,
          "B": 3,
          "C": 4,
          "list": "1,2,3",
          "x": 190,
          "y": -60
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
            "delay": 2.4
          }
        ],
        "expect": {
          "Kết quả": "Thoát",
          "A": 3,
          "list": "1,3",
          "x": 190
        }
      },
      {
        "kind": "timeline",
        "steps": [
          {
            "actor": 3
          },
          {
            "actor": 1
          },
          {
            "delay": 2.5
          }
        ],
        "expect": {
          "Kết quả": "Lặp",
          "B": 1,
          "list": "1,2",
          "x": -105,
          "y": -25
        }
      },
      {
        "kind": "timeline",
        "steps": [
          {
            "actor": 4
          },
          {
            "actor": 1
          },
          {
            "delay": 3.3
          }
        ],
        "expect": {
          "Kết quả": "Lặp",
          "C": 2,
          "list": "1,2,3",
          "x": 30,
          "y": -25
        }
      }
    ]
  },
  "visibleLists": {
    "Dãy": [
      330,
      6,
      145,
      95
    ]
  },
  "varPositions": {
    "Kết quả": [
      6,
      6
    ]
  },
  "printCompact": true
});
